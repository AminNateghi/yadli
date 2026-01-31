import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Modal, Spin } from 'antd';
import { usePanelFeedbacksAnswer, usePanelFeedbackView } from '@services/panel-feedbackQuery';
import { showMessage } from '@utils/commonUtils';
import { queryClient } from '@utils/queryClient';

interface FormProps {
  feedback: string;
  answer: string;
}

interface Props {
  id: string;
}

const PanelFeedbackAnswerModal: React.FC<Props> = ({ id }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm<FormProps>();

  // queries
  const { data: dataSource, isPending } = usePanelFeedbackView(isModalOpen, id);
  const { mutate: serviceAnswer, isPending: isPendingAnswer } = usePanelFeedbacksAnswer();

  useEffect(() => {
    if (dataSource) {
      form.setFieldValue('feedback', dataSource.feedback);
    }
  }, [dataSource]);

  const handleShowModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
  };

  const handleOk = () => {
    form
      .validateFields()
      .then(values => {
        serviceAnswer(
          {
            id: dataSource?.id!,
            answer: values.answer,
          },
          {
            onSuccess: res => {
              if (res) {
                showMessage({ status: 'success', content: 'Saved!' });
                form.resetFields();
                setIsModalOpen(false);
              } else {
                showMessage({ status: 'error', content: 'Error on save!' });
              }
            },
          }
        );
      })
      .catch(errorInfo => {
        console.error('Validation Failed:', errorInfo);
      });
  };

  return (
    <div>
      <Button
        size='small'
        color='blue'
        variant='outlined'
        onClick={handleShowModal}
      >
        Answer
      </Button>

      <Modal
        title='Answer Feedback'
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        confirmLoading={isPending}
        okButtonProps={{ loading: isPending }}
        okText='Submit Answer'
        cancelText='Close'
        destroyOnHidden
        maskClosable={false}
      >
        <Spin spinning={isPending}>
          <Form
            form={form}
            layout='vertical'
            disabled={isPendingAnswer}
          >
            <Form.Item
              label='Feedback'
              name='feedback'
            >
              <Input.TextArea
                readOnly
                dir='rtl'
                rows={4}
              />
            </Form.Item>

            <Form.Item
              name='answer'
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input.TextArea
                dir='rtl'
                rows={4}
              />
            </Form.Item>
          </Form>
        </Spin>
      </Modal>
    </div>
  );
};

export default PanelFeedbackAnswerModal;
